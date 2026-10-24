import { query } from '../config/database.js';

export const receiptRepository = {
  async createReceipt({
    groupId, uploadedBy, expenseId, fileName, fileUrl, mimeType, fileSize,
    processingStatus = 'UPLOADED'
  }, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      INSERT INTO receipts (
        group_id, uploaded_by, expense_id, file_name, file_url, mime_type, file_size, processing_status
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *;
    `;
    const res = await q(sql, [
      groupId, uploadedBy, expenseId || null, fileName, fileUrl, mimeType, fileSize, processingStatus
    ]);
    return res.rows[0];
  },

  async updateReceiptStatus(receiptId, status, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      UPDATE receipts
      SET processing_status = $1, processed_at = CASE WHEN $1 = 'PROCESSED' THEN CURRENT_TIMESTAMP ELSE processed_at END
      WHERE id = $2
      RETURNING *;
    `;
    const res = await q(sql, [status, receiptId]);
    return res.rows[0];
  },

  async createOcrResult({
    receiptId, rawText, merchantName, merchantAddress, merchantPhone, receiptNumber,
    receiptDate, receiptTime, subtotal, tax, discount = 0, total, currency = 'LKR',
    confidenceScore, provider = 'tesseract_ocr', processingTimeMs, status = 'RAW',
    discrepancyNotes = [], metadata = {}
  }, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      INSERT INTO ocr_results (
        receipt_id, raw_text, merchant_name, merchant_address, merchant_phone, receipt_number,
        receipt_date, receipt_time, subtotal, tax, discount, total, currency, confidence_score,
        provider, processing_time_ms, status, discrepancy_notes, metadata
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19)
      RETURNING *;
    `;
    const res = await q(sql, [
      receiptId, rawText || null, merchantName || null, merchantAddress || null, merchantPhone || null,
      receiptNumber || null, receiptDate || null, receiptTime || null, subtotal || null, tax || null,
      discount, total, currency, confidenceScore || null, provider, processingTimeMs || null,
      status, discrepancyNotes, JSON.stringify(metadata)
    ]);
    return res.rows[0];
  },

  async addOcrItems(ocrResultId, items, client = null) {
    const q = client ? client.query.bind(client) : query;
    const createdItems = [];
    for (const item of items) {
      const sql = `
        INSERT INTO ocr_items (
          ocr_result_id, item_name, quantity, unit_price, total_price,
          confidence_score, raw_text, is_false_discount, bounding_box
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        RETURNING *;
      `;
      const res = await q(sql, [
        ocrResultId, item.itemName, item.quantity || 1, item.unitPrice, item.totalPrice,
        item.confidenceScore || null, item.rawText || null, !!item.isFalseDiscount,
        item.boundingBox ? JSON.stringify(item.boundingBox) : null
      ]);
      createdItems.push(res.rows[0]);
    }
    return createdItems;
  },

  async getReceiptDetails(receiptId, client = null) {
    const q = client ? client.query.bind(client) : query;
    const receiptSql = `
      SELECT r.*, u.name AS uploader_name, u.email AS uploader_email
      FROM receipts r
      JOIN users u ON r.uploaded_by = u.id
      WHERE r.id = $1;
    `;
    const receiptRes = await q(receiptSql, [receiptId]);
    if (!receiptRes.rows[0]) return null;

    const receipt = receiptRes.rows[0];

    const ocrSql = `
      SELECT * FROM ocr_results
      WHERE receipt_id = $1
      ORDER BY created_at DESC
      LIMIT 1;
    `;
    const ocrRes = await q(ocrSql, [receiptId]);
    receipt.ocr_result = ocrRes.rows[0] || null;

    if (receipt.ocr_result) {
      const itemsSql = `
        SELECT * FROM ocr_items
        WHERE ocr_result_id = $1
        ORDER BY created_at ASC;
      `;
      const itemsRes = await q(itemsSql, [receipt.ocr_result.id]);
      receipt.ocr_items = itemsRes.rows;
    } else {
      receipt.ocr_items = [];
    }

    return receipt;
  }
};
