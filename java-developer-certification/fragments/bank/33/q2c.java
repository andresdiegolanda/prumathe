import java.util.function.*;
public class Main {
  public static void main(String[] args) {
    int days = 7;
    IntSupplier s = () -> days;
    if (days > 9) days++;
    System.out.println(s.getAsInt());
  }
}
