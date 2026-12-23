import java.util.function.*;
public class Main {
  public static void main(String[] args) {
    int days = 7;
    IntSupplier s = () -> days;
    // here
    System.out.println(s.getAsInt());
  }
}
