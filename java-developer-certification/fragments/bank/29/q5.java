public class Main {
  public static void main(String[] args) {
    Object[] all = new Integer[2];
    try {
      all[0] = "Dune";
    } catch (ArrayStoreException e) {
      System.out.println("a");
    } catch (ClassCastException e) {
      System.out.println("b");
    } catch (RuntimeException e) {
      System.out.println("c");
    }
  }
}
