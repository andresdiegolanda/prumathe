public class NoParent {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
class Item { }
record Book(int pages) extends Item { }
