public class Main {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
sealed interface Item { }
class Book implements Item { }
non-sealed class Disc implements Item { }
class Audio extends Disc { }
non-sealed class Vinyl extends Disc { }
enum Kind implements Item { POSTER }
