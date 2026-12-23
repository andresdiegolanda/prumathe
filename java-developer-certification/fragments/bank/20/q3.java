public class Main {
  public static void main(String[] args) {
    Kind k = Kind.valueOf("BOOK");
    System.out.print(k + " ");
    System.out.println(k.name());
  }
}
enum Kind {
  BOOK;
  public String toString() {
    return "book";
  }
}
