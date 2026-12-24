import java.util.*;
public class Room {
  public static void main(String[] args) {
    var list = new ArrayList<Integer>(2);
    list.add(21);
    list.add(14);
    list.add(7);
    list.remove(0);
    System.out.println(list);
  }
}
