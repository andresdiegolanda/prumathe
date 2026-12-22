import java.util.function.IntSupplier;

public class Capture {
  public static void main(String[] args) {
    IntSupplier a = rule(7);
    IntSupplier b = rule(21);
    System.out.println(a.getAsInt() + " " + b.getAsInt());
  }

  static IntSupplier rule(int days) {
    class Rule implements IntSupplier {
      public int getAsInt() {
        return days * 2;
      }
    }
    return new Rule();
  }
}
