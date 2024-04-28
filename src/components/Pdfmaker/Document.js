import React from "react";
import { Document, Page, View, StyleSheet, Image } from "@react-pdf/renderer";

// Create styles
const styles = StyleSheet.create({
  page: {
    flexDirection: "row",
    backgroundColor: "#E4E4E4",
    padding: 10,
  },
  section: {
    flexGrow: 1,
    flexWrap: "wrap",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  imageContainer: {
    width: "45%",
    marginBottom: 10,
  },
  image: {
    width: "100%",
    height: "auto",
  },
});

const PDFDocument = ({ images }) => {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.section}>
          {images.map((img, index) => (
            <View key={index} style={styles.imageContainer}>
              <Image style={styles.image} src={img} />
            </View>
          ))}
        </View>
      </Page>
    </Document>
  );
};

export default PDFDocument;
