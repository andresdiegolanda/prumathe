import java.util.List;

public class SameErasure {
  public static void main(String[] args) {
    show(List.of("Dune"));
  }

  static void show(List<String> titles) {
    System.out.println("titles");
  }

  static void show(List<Integer> days) {
    System.out.println("days");
  }
}
