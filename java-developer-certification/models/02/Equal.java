public class Equal {
  public static void main(String[] args) {
    Book a = new Book();
    Book c = new Book();
    System.out.println(a.equals(c));
    String s = new String("Dune");
    String t = new String("Dune");
    System.out.println(s == t);
    System.out.println(s.equals(t));
  }
}

class Book {
  int pages;
}
