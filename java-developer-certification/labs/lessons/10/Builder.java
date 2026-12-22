public class Builder {
  public static void main(String[] args) {
    StringBuilder line = new StringBuilder("Dune");
    line.append(" 310").insert(0, "* ");
    System.out.println(line);
    line.delete(0, 2).replace(0, 1, "J");
    System.out.println(line + " " + line.length());
    System.out.println(line.reverse());
  }
}
