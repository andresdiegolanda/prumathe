import java.util.*;
public class Buckets {
  public static void main(String[] args) {
    var m = new HashMap<Key, Integer>();
    m.put(new Key(5), 21);
    m.put(new Key(21), 14);
    m.put(new Key(5), 7);
  }
}
class Key {
  int n;
  Key(int n) { this.n = n; }
  public int hashCode() { return n; }
  public boolean equals(Object o) {
    return o instanceof Key x && x.n == n;
  }
}
