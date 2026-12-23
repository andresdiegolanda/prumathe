public class NotAChild {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
sealed interface Item permits Disc { }
final class Disc { }
