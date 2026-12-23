public class Main {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
class Item { }
interface Lendable { }
record Book(int pages) { }
record Map(int scale) extends Item { }
