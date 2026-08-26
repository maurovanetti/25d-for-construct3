"use strict";

{
	const C3 = globalThis.C3;

	C3.Behaviors.maurovanetti_TwoDotFiveD.Type = class MyBehaviorType extends globalThis.ISDKBehaviorTypeBase
	{
		constructor(behaviorType)
		{
			super(behaviorType);
		}
		
		Release()
		{
			super.Release();
		}
		
		OnCreate()
		{	
		}
	};
}