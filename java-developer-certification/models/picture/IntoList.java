import java.util.ArrayList;

public class IntoList {
  public static void main(String[] args) {
    int n = 127;
    var list = new ArrayList<Integer>();
    Integer boxed = n;
    list.add(boxed);
    Integer first = list.get(0);
    int back = first;
    System.out.println(first == boxed);
    System.out.println(back);
  }
}
