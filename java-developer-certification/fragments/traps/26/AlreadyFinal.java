public class AlreadyFinal {
  public static void main(String[] args) {
    Item item = new Book();
    System.out.println("ok");
  }
}
sealed interface Item permits Book { }
record Book() implements Item { }
