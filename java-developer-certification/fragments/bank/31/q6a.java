import java.io.*;
import java.util.*;
public class Main {
  public static void main(String[] args) {
    try (var x = new StringBuilder("a")) {
      System.out.println("ok");
    }
  }
}
