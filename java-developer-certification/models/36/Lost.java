import java.util.*;
public class Lost {
  public static void main(String[] args) {
    Set<Key> set = new HashSet<>();
    Key k = new Key();
    set.add(k);
    k.n = 7;
    System.out.println(set.contains(k));
  }
}
class Key {
  int n = 5;
  public int hashCode() { return n; }
  public boolean equals(Object o) {
    return o instanceof Key x && x.n == n;
  }
}
