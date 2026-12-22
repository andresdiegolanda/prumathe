import java.io.BufferedReader;
import java.io.Console;
import java.io.IOException;
import java.io.InputStreamReader;

public class Ask {
  public static void main(String[] args) throws IOException {
    Console console = System.console();
    if (console == null) {
      System.out.println("there is no console");
      var in = new BufferedReader(new InputStreamReader(System.in));
      System.out.println("hello, " + in.readLine());
    } else {
      String name = console.readLine("name? ");
      console.printf("hello, %s%n", name);
    }
  }
}
