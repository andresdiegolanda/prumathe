import java.util.*;
public class Main {
  public static void main(String[] args) {
    var set = new HashSet<Key>();
    set.add(new Key(1));
    set.add(new Key(2));
    set.add(new Key(1));
    System.out.println(set.size());
  }
}
record Key(int n) {
  public int hashCode() { return 1; }
}
