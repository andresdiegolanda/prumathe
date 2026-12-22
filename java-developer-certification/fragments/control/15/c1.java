public class Main {
  public static void main(String[] args) {
    new Book();
    System.out.println();
  }
}

class Book {
  { System.out.print("a"); }

  Book() {
    this(1);
    System.out.print("d");
  }

  Book(int n) {
    System.out.print("c");
  }

  { System.out.print("b"); }
}
