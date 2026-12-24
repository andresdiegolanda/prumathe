import java.util.*;
public class Main {
  public static void main(String[] args) {
    var set = new HashSet<Key>();
    var k = new Key();
    set.add(k);
    k.n = k.n + 4;
    System.out.println(set.contains(k));
  }
}
class Key {
  int n = 5, days;
  public int hashCode() { return n; }
  public boolean equals(Object o) {
    return o instanceof Key x && x.n == n;
  }
}
