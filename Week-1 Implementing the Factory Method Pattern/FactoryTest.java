public class FactoryTest {
    public static void main(String[] args) {

        DocumentFactory wordFactory = new WordFactory();
        wordFactory.displayDocument();

        DocumentFactory pdfFactory = new PdfFactory();
        pdfFactory.displayDocument();

        DocumentFactory excelFactory = new ExcelFactory();
        excelFactory.displayDocument();
    }
}