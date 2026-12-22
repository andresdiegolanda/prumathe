import java.util.ArrayList;

public class Changes extends ArrayList<String> {
  public static void main(String[] args) {
    Changes list = new Changes();
    list.add("Dune");
    list.add("Emma");
    list.remove("Dune");
    System.out.println(list.modCount + " changes");
  }
}
