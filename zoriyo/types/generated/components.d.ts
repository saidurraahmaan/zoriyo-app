import type { Schema, Struct } from '@strapi/strapi';

export interface FreeShippingRuleFreeShippingRule
  extends Struct.ComponentSchema {
  collectionName: 'components_free_shipping_rule_free_shipping_rules';
  info: {
    displayName: 'Free Shipping Rule';
  };
  attributes: {
    active: Schema.Attribute.Boolean;
    applicableShippingType: Schema.Attribute.Enumeration<
      ['Standard', 'Frozen', 'Bulk', 'Weighted']
    >;
    conditionType: Schema.Attribute.Enumeration<
      ['Quantity', 'OrderTotal', 'Category', 'ShippingType', 'Location']
    >;
    value: Schema.Attribute.String;
  };
}

export interface OrderItemOrderItem extends Struct.ComponentSchema {
  collectionName: 'components_order_item_order_items';
  info: {
    displayName: 'Order Item';
  };
  attributes: {
    product: Schema.Attribute.Relation<'oneToOne', 'api::product.product'>;
    productVariation: Schema.Attribute.Component<
      'product-variation.product-variation',
      false
    >;
    quantity: Schema.Attribute.Integer;
    subTotal: Schema.Attribute.Decimal;
    unitPrice: Schema.Attribute.Decimal;
    weight: Schema.Attribute.Decimal;
  };
}

export interface ProductVariationProductVariation
  extends Struct.ComponentSchema {
  collectionName: 'components_product_variation_product_variations';
  info: {
    displayName: 'Product Variation';
  };
  attributes: {
    attributes: Schema.Attribute.JSON;
    name: Schema.Attribute.String;
    price: Schema.Attribute.Decimal;
    stockQuantity: Schema.Attribute.Integer;
  };
}

export interface ShippingComponentShippingComponent
  extends Struct.ComponentSchema {
  collectionName: 'components_shipping_component_shipping_components';
  info: {
    displayName: 'Shipping Component';
  };
  attributes: {
    freeShipping: Schema.Attribute.Component<
      'free-shipping-rule.free-shipping-rule',
      true
    >;
    shippingRules: Schema.Attribute.Component<
      'shipping-rule.shipping-rule',
      true
    >;
    shippingUnit: Schema.Attribute.Enumeration<
      ['PerOrder', 'PerItem', 'PerBatch', 'PerKg']
    >;
  };
}

export interface ShippingRuleShippingRule extends Struct.ComponentSchema {
  collectionName: 'components_shipping_rule_shipping_rules';
  info: {
    displayName: 'Shipping Rule';
  };
  attributes: {
    active: Schema.Attribute.Boolean;
    charge: Schema.Attribute.Decimal;
    conditionType: Schema.Attribute.Enumeration<
      ['Quantity', 'Weight', 'Location', 'ShippingType']
    >;
    location: Schema.Attribute.String;
    maxValue: Schema.Attribute.Decimal;
    minValue: Schema.Attribute.Decimal;
    shippingType: Schema.Attribute.Enumeration<
      ['Standard', 'Frozen', 'Bulk', 'Weighted']
    >;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'free-shipping-rule.free-shipping-rule': FreeShippingRuleFreeShippingRule;
      'order-item.order-item': OrderItemOrderItem;
      'product-variation.product-variation': ProductVariationProductVariation;
      'shipping-component.shipping-component': ShippingComponentShippingComponent;
      'shipping-rule.shipping-rule': ShippingRuleShippingRule;
    }
  }
}
