import java.io.*;
import java.util.*;
public class Main {
  public static void main(String[] args) {
    try (var x = new StringReader("a")) {
      System.out.println("ok");
    }
  }
}
