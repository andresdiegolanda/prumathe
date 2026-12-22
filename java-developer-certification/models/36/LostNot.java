import java.util.*;
public class LostNot {
  public static void main(String[] args) {
    Set<Key> set = new HashSet<>();
    Key k = new Key();
    set.add(k);
    k.days = 7;
    System.out.println(set.contains(k));
  }
}
class Key {
  int n = 5, days = 21;
  public int hashCode() { return n; }
  public boolean equals(Object o) {
    return o instanceof Key x && x.n == n;
  }
}
