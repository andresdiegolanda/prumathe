import java.util.*;
public class BucketsOne {
  public static void main(String[] args) {
    var m = new HashMap<Key, Integer>();
    m.put(new Key(5), 21);
    m.put(new Key(6), 14);
    m.put(new Key(5), 7);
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
