public class InnerBlock {
  public static void main(String[] args) {
    int n = 1;
    {
      int n = 2;
    }
    System.out.println(n);
  }
}
