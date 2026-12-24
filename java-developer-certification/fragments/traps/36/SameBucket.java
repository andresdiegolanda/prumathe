import java.util.*;
public class SameBucket {
  public static void main(String[] args) {
    var set = new HashSet<Key>();
    set.add(new Key(5));
    set.add(new Key(6));
    System.out.println(set.size());
  }
}
class Key {
  int n;
  Key(int n) { this.n = n; }
  public int hashCode() { return 1; }
  public boolean equals(Object o) {
    return o instanceof Key x && x.n == n;
  }
}
