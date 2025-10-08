// React
import React from 'react';
// React-PDF
import { Document, Page, Text, View } from '@react-pdf/renderer';
// Purchases
import { IGetPurchasesDTO } from '@/features/admin/purchases/interfaces/DTOs/IGetPurchasesDTO';
// Shared
import { pdfStyles as styles } from '@/shared/styles/pdfStyles';

const GeneratePurchasesPDFTable: React.FC<{
  data: IGetPurchasesDTO;
}> = ({ data: { codigo_compra, proveedor, fecha_compra, total, estado } }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <Text style={styles.title}>Resumen de Compra</Text>

      <View style={styles.table}>
        <View style={styles.tableRowHeader}>
          <Text style={styles.tableCellHeader}>Proveedor</Text>
          <Text style={styles.tableCellHeader}>Total</Text>
          <Text style={styles.tableCellHeader}>Fecha de Compra</Text>
          <Text style={styles.tableCellHeader}>Estado</Text>
        </View>

        <View style={styles.tableRow} key={codigo_compra}>
          <Text style={styles.tableCell}>{proveedor}</Text>
          <Text style={styles.tableCell}>${total}</Text>
          <Text style={styles.tableCell}>{new Date(fecha_compra).toLocaleDateString()}</Text>
          <Text style={styles.tableCell}>{estado}</Text>
        </View>
      </View>
    </Page>
  </Document>
);

export default GeneratePurchasesPDFTable;
