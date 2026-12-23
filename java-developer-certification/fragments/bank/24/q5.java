public class Main {
  public static void main(String[] args) {
    String s = "" + new Book();
    System.out.println(s);
  }
}
class Book {
  int pages = 310;
  public int hashCode() { return 16; }
}
