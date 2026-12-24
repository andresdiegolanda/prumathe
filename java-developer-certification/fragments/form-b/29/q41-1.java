public class Main {
  public static void main(String[] args) {
    try {
      System.out.println(Shelf.size);
    } catch (ArithmeticException e) {
      System.out.println("a");
    } catch (Exception e) {
      System.out.println("b");
    } catch (Error e) {
      System.out.println("c");
    }
  }
}
class Shelf {
  static int none = 0;
  static int size = 7 / none;
}
