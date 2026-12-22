public class Main {
  public static void main(String[] args) {
    String s = "loan";
    s.concat("s").toUpperCase();
    s = s.concat("s");
    s.substring(1);
    System.out.print(s + " ");
    System.out.println(s.length());
  }
}
