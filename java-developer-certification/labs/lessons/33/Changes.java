import java.util.function.IntSupplier;

public class Changes {
  public static void main(String[] args) {
    int days = 21;
    IntSupplier a = () -> days;
    days = 14;
    int pages = 310;
    pages++;
    IntSupplier b = () -> pages;
    int count = 0;
    Runnable c = () -> count++;
    for (int i = 0; i < 3; i++) {
      Runnable d = () -> System.out.println(i);
    }
  }
}
