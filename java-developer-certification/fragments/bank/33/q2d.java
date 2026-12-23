import java.util.function.*;
public class Main {
  public static void main(String[] args) {
    int days = 7;
    IntSupplier s = () -> days;
    s = () -> 9;
    System.out.println(s.getAsInt());
  }
}
