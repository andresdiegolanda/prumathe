import java.util.function.*;
public class Main {
  static int n = 5;
  public static void main(String[] args) {
    int a = 1, b = 2, c = 3;
    int[] d = {4};
    b++;
    IntSupplier v = () -> a;
    IntSupplier w = () -> b;
    IntSupplier x = () -> d[0]++;
    IntSupplier y = () -> n++;
    IntSupplier z = () -> c++;
  }
}
