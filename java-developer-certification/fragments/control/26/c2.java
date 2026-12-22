public class Main {
  public static void main(String[] args) {
    Item item = new Book();
    System.out.println(item.days());
  }
}

sealed interface Item
    permits Book, Map {
  default int days() { return 21; }
}
record Book() implements Item { }
record Map() { }
