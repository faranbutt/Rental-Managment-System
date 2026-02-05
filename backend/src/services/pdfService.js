import PDFDocument from 'pdfkit';
import { db } from '../db/index.js';
import { rentals, rentalItems } from '../models/rentalSchema.js';
import { inventory } from '../models/inventorySchema.js';
import { eq } from 'drizzle-orm';

class PDFService {
    async generateInvoice(rentalId, res) {
        
        const [rental] = await db.select().from(rentals).where(eq(rentals.id, rentalId));
        if (!rental) throw new Error("Rental not found");

        const items = await db.select({
            name: inventory.name,
            quantity: rentalItems.quantity,
            pricePerDay: inventory.pricePerDay
        })
        .from(rentalItems)
        .innerJoin(inventory, eq(rentalItems.inventoryId, inventory.id))
        .where(eq(rentalItems.rentalId, rentalId));

        
        const doc = new PDFDocument({ margin: 50 });
        doc.pipe(res);

        doc.fillColor("#444444").fontSize(20).text("MOONLIGHTS RENTALS", 50, 50);
        doc.fontSize(10).text("123 Studio Lane, Hollywood, CA", 50, 80);
        doc.text(`Invoice Date: ${new Date().toLocaleDateString()}`, 50, 95);
        doc.moveDown();
        doc.fontSize(12).text(`Bill To: ${rental.clientName || 'Valued Client'}`, 50, 130);
        doc.text(`Order #: ${rental.orderNumber || rental.id}`, 50, 145);
        doc.moveDown();
        const tableTop = 200;
        doc.font("Helvetica-Bold");
        doc.text("Item", 50, tableTop);
        doc.text("Qty", 250, tableTop, { width: 50, align: 'right' });
        doc.text("Price/Day", 350, tableTop, { width: 70, align: 'right' });
        doc.text("Total", 450, tableTop, { width: 100, align: 'right' });
        doc.moveTo(50, tableTop + 15).lineTo(550, tableTop + 15).stroke();

        let position = tableTop + 30;
        doc.font("Helvetica");
        
        items.forEach(item => {
            const price = parseFloat(item.pricePerDay || 0);
            const qty = parseInt(item.quantity || 0);
            const lineTotal = (price * qty).toFixed(2);
            
            doc.text(item.name, 50, position);
            doc.text(qty.toString(), 250, position, { width: 50, align: 'right' });
            doc.text(`$${price.toFixed(2)}`, 350, position, { width: 70, align: 'right' });
            doc.text(`$${lineTotal}`, 450, position, { width: 100, align: 'right' });
            
            position += 20;
        });
        doc.moveTo(50, position + 10).lineTo(550, position + 10).stroke();
        const finalTotal = parseFloat(rental.totalAmount || 0).toFixed(2);
        doc.font("Helvetica-Bold").text(`GRAND TOTAL: $${finalTotal}`, 350, position + 25, { width: 200, align: 'right' });
        doc.end();
    }
}

export default new PDFService();