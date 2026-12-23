import java.util.*;
public class OnlyToTakeOut {
  public static void main(String[] args) {
    List<? extends Number> from =
        new ArrayList<Integer>();
    from.add(7);
  }
}
