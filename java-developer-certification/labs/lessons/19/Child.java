public class Child {
  public static void main(String[] args) {
    System.out.println(new Book("Dune").title());
  }
}

class Item {}

record Book(String title) extends Item {}
