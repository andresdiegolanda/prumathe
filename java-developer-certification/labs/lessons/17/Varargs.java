public class Varargs {
  public static void main(String[] args) {
    pages();
    pages(310);
    pages(310, 500);
    pages(new int[] {1, 2, 3});
  }

  static void pages(int... all) {
    System.out.println("int... " + all.length);
  }

  static void pages(Object one) {
    System.out.println("Object");
  }
}
