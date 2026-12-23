public class Main {
  public static void main(String[] args) {
    new Book();
    System.out.print("-");
    new Book();
  }
}
class Book {
  Book() { add("c"); }
  int n = add("a");
  { add("b"); }
  static int add(String s) {
    System.out.print(s);
    return 1;
  }
}
