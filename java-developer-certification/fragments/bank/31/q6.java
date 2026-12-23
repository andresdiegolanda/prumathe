import java.io.*;
import java.util.*;
public class Main {
  public static void main(String[] args) {
    try (var x = /* here */) {
      System.out.println("ok");
    }
  }
}
