public class Row {
  public static void main(String[] args) {
    int[] pages = new int[3];
    pages[0] = 310;
    pages[2] = 96;
    int[] same = pages;
    same[1] = 500;
    System.out.println(pages[1]);
    System.out.println(pages.length);
  }
}
