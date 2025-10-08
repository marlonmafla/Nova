// React
import React from 'react';
// React-PDF
import { Document, Page, Text, View } from '@react-pdf/renderer';
// Payments
import { IGetPaymentsDTO } from '@/features/admin/payments/interfaces/DTOs/IGetPaymentsDTO';
// Shared
import { pdfStyles as styles } from '@/shared/styles/pdfStyles';

const GeneratePaymentsPDFTable: React.FC<{
  data: IGetPaymentsDTO;
}> = ({ data: { codigo_abono, cliente, fecha_abono, monto, estado } }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <Text style={styles.title}>Resumen del abono</Text>

      <View style={styles.table}>
        <View style={styles.tableRowHeader}>
          <Text style={styles.tableCellHeader}>Cliente</Text>
          <Text style={styles.tableCellHeader}>Monto</Text>
          <Text style={styles.tableCellHeader}>Fecha de abono</Text>
          <Text style={styles.tableCellHeader}>Estado</Text>
        </View>

        <View style={styles.tableRow} key={codigo_abono}>
          <Text style={styles.tableCell}>{cliente}</Text>
          <Text style={styles.tableCell}>${monto}</Text>
          <Text style={styles.tableCell}>{new Date(fecha_abono).toLocaleDateString()}</Text>
          <Text style={styles.tableCell}>{estado}</Text>
        </View>
      </View>
    </Page>
  </Document>
);

export default GeneratePaymentsPDFTable;
