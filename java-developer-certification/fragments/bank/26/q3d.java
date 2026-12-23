public class Main {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
sealed interface Item permits Map { }
final record Map() implements Item {}
