public class Slices {
  public static void main(String[] args) {
    String word = "library";
    System.out.println(word.substring(2, 5));
    System.out.println(word.substring(2, 5).length());
    System.out.println(word.indexOf('r') + " " + word.charAt(0));
    System.out.println(word.substring(7).isEmpty());
    System.out.println(word.substring(5, 9));
  }
}
