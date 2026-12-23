import java.io.*;
import java.util.concurrent.Callable;
import java.util.function.Supplier;
public class Main {
  public static void main(String[] args) {
    Supplier<Integer> s = () -> read();
    System.out.println("ok");
  }
  static int read() throws IOException {
    return 7;
  }
}
interface Opener {
  int open() throws IOException;
}
