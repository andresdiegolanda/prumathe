import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;

public class Copy {
  public static void main(String[] args) throws IOException {
    try (var out = new FileOutputStream("one.bin")) {
      for (int i = 0; i < 10; i++) out.write(i);
    }
    byte[] box = new byte[4];
    try (var in = new FileInputStream("one.bin"); var out = new FileOutputStream("two.bin")) {
      int n;
      while ((n = in.read(box)) != -1) {
        System.out.println("read " + n);
        out.write(box, 0, n);
      }
    }
    try (var in = new FileInputStream("two.bin")) {
      System.out.println("in the copy: " + in.readAllBytes().length);
    }
  }
}
