public class Each {
  public static void main(String[] args) {
    int[] pages = {310, 96, 500};
    for (int p : pages) {
      p = 0;
      System.out.println(p);
    }
    System.out.println(pages[0]);
  }
}
