import java.util.*;
public class NoLongerThere {
  public static void main(String[] args) {
    try (var text = new Scanner("7")) {
      text.nextInt();
    } finally {
      text.close();
    }
  }
}
