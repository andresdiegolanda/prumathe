import java.util.*;

public class Contract {
  record Point(int x, int y) {}

  static class Label {
    final String text;
    Label(String text) { this.text = text; }
    @Override public boolean equals(Object o) { return o instanceof Label l && l.text.equalsIgnoreCase(text); }
    @Override public int hashCode() { return text.hashCode(); }
  }

  public static void main(String[] args) {
    Set<Point> points = new HashSet<>();
    System.out.println(points.add(new Point(1, 2)) + " " + points.add(new Point(1, 2)));
    Label a = new Label("dune"), b = new Label("DUNE");
    System.out.println(a.equals(b) + " " + (a.hashCode() == b.hashCode()));
    System.out.println(new HashSet<>(List.of(a)).contains(b) + " " + List.of(a).contains(b));
  }
}
