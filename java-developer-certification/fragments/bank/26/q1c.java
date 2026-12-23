public class Main {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
sealed interface Item permits Book { }
sealed class Book implements Item { }
