import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;

public class Lines {
  public static void main(String[] args) throws IOException {
    try (var out = new BufferedWriter(new FileWriter("days.txt"))) {
      out.write("lunes");
      out.newLine();
      out.write("miércoles");
      out.newLine();
    }
    try (var in = new BufferedReader(new FileReader("days.txt"))) {
      String line;
      while ((line = in.readLine()) != null) {
        System.out.println(line + ": " + line.length());
      }
    }
  }
}
