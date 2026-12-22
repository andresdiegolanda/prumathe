package shop;

import java.util.ServiceLoader;
import tax.Tax;

public class Main {
  public static void main(String[] args) {
    ServiceLoader.load(Tax.class).stream()
        .map(p -> p.get().name())
        .sorted()
        .forEach(System.out::println);
    System.out.println(ServiceLoader.load(Tax.class).stream().count());
  }
}
